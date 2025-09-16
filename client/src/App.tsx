import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

const sampleHTML = `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 40px;
        }
        h1 {
            color: #333;
            border-bottom: 2px solid #4CAF50;
            padding-bottom: 10px;
        }
        p {
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <h1>Sample Document</h1>
    <p>This is a sample HTML document that will be converted to PDF.</p>
    <ul>
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
    </ul>
</body>
</html>`;

function App() {
  const [html, setHtml] = useState(sampleHTML)
  const [filename, setFilename] = useState('document.pdf')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleConvert = async () => {
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      const response = await fetch('http://localhost:3001/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          html, 
          filename: filename || 'document.pdf' 
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate PDF')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = filename || 'document.pdf'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      setSuccess(`PDF generated successfully! Downloaded as ${filename || 'document.pdf'}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setHtml('')
    setFilename('document.pdf')
    setError(null)
    setSuccess(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="container mx-auto max-w-5xl">
        <header className="text-center text-gray-900 mb-8 py-8">
          <h1 className="text-4xl font-bold mb-3">HTML to PDF Converter</h1>
          <p className="text-lg text-gray-600">Convert your HTML code into a downloadable PDF document</p>
        </header>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Conversion Settings</CardTitle>
            <CardDescription>Enter your HTML code below and customize the output filename</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="html-input">HTML Code</Label>
              <Textarea
                id="html-input"
                placeholder="Paste your HTML code here..."
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                className="min-h-[400px] font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="filename">PDF Filename (optional)</Label>
              <input
                type="text"
                id="filename"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="document.pdf"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-muted-foreground">Leave empty for default filename</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
                {success}
              </div>
            )}

            <div className="flex gap-3">
              <Button 
                onClick={handleConvert} 
                disabled={loading || !html.trim()}
                className="flex-1"
                size="lg"
              >
                {loading ? 'Converting...' : 'Convert to PDF'}
              </Button>
              <Button 
                onClick={handleClear}
                variant="outline"
                size="lg"
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8 shadow-xl">
          <CardHeader>
            <CardTitle>How it works</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Paste your HTML code in the textarea above</li>
              <li>Optionally specify a filename for your PDF</li>
              <li>Click "Convert to PDF" to generate your document</li>
              <li>Your PDF will automatically download</li>
            </ol>

            <h3 className="font-semibold mt-6 mb-2">Features</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Supports full HTML5 and CSS3</li>
              <li>Preserves styling and formatting</li>
              <li>A4 page format with margins</li>
              <li>Background colors and images included</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App