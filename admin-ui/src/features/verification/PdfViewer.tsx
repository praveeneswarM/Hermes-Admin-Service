'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExternalLink, Download, FileText } from 'lucide-react';

interface PdfViewerProps {
  pdfUrl?: string;
  blobName?: string;
}

export function PdfViewer({ pdfUrl, blobName }: PdfViewerProps) {
  // Resolve mock paths or absolute external SAS paths
  const getFullPdfUrl = (url?: string) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const hostBase = apiBase.replace(/\/api$/, '');
    return `${hostBase}${url}`;
  };

  const resolvedUrl = getFullPdfUrl(pdfUrl);

  const handleDownload = () => {
    if (!resolvedUrl) return;
    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.download = blobName || 'policy-document.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="border border-border bg-card shadow-sm h-full flex flex-col min-h-[550px]">
      <CardHeader className="flex flex-row items-center justify-between pb-3 border-b space-y-0">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle className="text-sm font-bold tracking-wide uppercase">Document Review</CardTitle>
        </div>
        {resolvedUrl && (
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="h-8 border-muted hover:bg-muted text-xs font-semibold gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-8 border-muted hover:bg-muted text-xs font-semibold gap-1.5"
            >
              <a href={resolvedUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                Pop Out
              </a>
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-muted/30">
        {resolvedUrl ? (
          <ScrollArea className="w-full h-[500px]">
            <iframe
              src={`${resolvedUrl}#toolbar=0`}
              className="w-full h-[500px] border-none"
              title="PDF Claim Document Viewer"
            />
          </ScrollArea>
        ) : (
          <div className="flex flex-col items-center justify-center h-[500px]">
            <FileText className="h-10 w-10 text-muted-foreground/35 mb-2.5" />
            <p className="text-xs font-semibold text-muted-foreground">Document url is unavailable.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
