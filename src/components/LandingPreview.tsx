interface Props {
  html: string;
  onClose: () => void;
}

export default function LandingPreview({ html, onClose }: Props) {
  function download() {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'landing-page.html';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="bg-amber-50 border-b border-amber-100 px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-sm font-semibold text-amber-800">Your landing page is ready!</p>
          <p className="text-xs text-amber-600">
            Download it, then drag the file to{' '}
            <a
              href="https://app.netlify.com/drop"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              netlify.com/drop
            </a>{' '}
            to publish it free in 30 seconds.
          </p>
        </div>
        <button onClick={onClose} className="text-amber-400 hover:text-amber-600 text-lg leading-none ml-3">
          ×
        </button>
      </div>
      <div className="flex gap-2">
        <button
          onClick={download}
          className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          ⬇ Download HTML
        </button>
        <button
          onClick={() => {
            const win = window.open('', '_blank');
            if (win) { win.document.write(html); win.document.close(); }
          }}
          className="bg-white border border-amber-200 hover:border-amber-300 text-amber-700 text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          👁 Preview
        </button>
      </div>
    </div>
  );
}
