// Dữ liệu có cấu trúc cho Google. Thay "<" để chữ trong dữ liệu không thoát khỏi thẻ script.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}
