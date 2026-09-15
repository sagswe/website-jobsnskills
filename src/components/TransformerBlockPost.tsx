import transformerBlockUrl from '../blog/transformer-block.html?url'

export default function TransformerBlockPost() {
  return (
    <iframe
      className="standalone-blog-post"
      src={transformerBlockUrl}
      title="Inside a Transformer Block"
    />
  )
}
