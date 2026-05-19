import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none break-words
      prose-p:leading-relaxed prose-pre:bg-muted prose-pre:border prose-pre:shadow-sm
      prose-ul:my-2 prose-li:my-0.5"
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
