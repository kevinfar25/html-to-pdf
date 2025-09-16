import express from 'express';
import puppeteer from 'puppeteer';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/convert', async (req, res) => {
    let browser = null;
    try {
        const { html, filename = 'document.pdf' } = req.body;

        if (!html) {
            return res.status(400).json({ error: 'HTML content is required' });
        }

        // Sanitize filename to avoid reserved names and spaces
        const sanitizedFilename = filename
            .replace(/\s+/g, '_')
            .replace(/[^a-zA-Z0-9._-]/g, '');

        console.log('Starting PDF generation...');
        
        browser = await puppeteer.launch({
            headless: true,
            defaultViewport: null,
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--disable-web-security',
                '--disable-features=IsolateOrigins',
                '--disable-site-isolation-trials',
                '--single-process',
                '--no-zygote'
            ]
        });

        console.log('Browser launched successfully');

        const page = await browser.newPage();
        
        // Set a proper viewport
        await page.setViewport({ width: 1920, height: 1080 });
        
        // Add base tag to ensure relative URLs work
        const htmlWithBase = `
            <!DOCTYPE html>
            <html>
            <head>
                <base href="data:text/html;base64,">
                <meta charset="UTF-8">
            </head>
            <body>
                ${html}
            </body>
            </html>
        `;
        
        await page.setContent(htmlWithBase, {
            waitUntil: ['domcontentloaded', 'networkidle0']
        });

        console.log('Content set successfully');

        // Wait a bit for any async rendering
        await page.evaluateHandle('document.fonts.ready');
        
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            preferCSSPageSize: false,
            displayHeaderFooter: false,
            margin: {
                top: '20mm',
                right: '20mm',
                bottom: '20mm',
                left: '20mm'
            }
        });

        console.log('PDF generated successfully, size:', pdfBuffer.length);

        await browser.close();
        browser = null;

        // Set proper headers
        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${sanitizedFilename}"`,
            'Content-Length': pdfBuffer.length,
            'Cache-Control': 'no-cache'
        });

        res.end(pdfBuffer);
    } catch (error) {
        console.error('PDF generation error:', error);
        if (browser) {
            await browser.close();
        }
        res.status(500).json({ error: 'Failed to generate PDF: ' + error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Open this URL in your browser to use the HTML to PDF converter');
});