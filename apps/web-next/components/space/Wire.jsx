// Text with a wireframe twin. The solid (embossed) layer is the real text; the
// wire layer draws the same string from `data-text` in pseudo-elements (front
// face + offset back face), so the words appear only once in the page text.
// By default the wire wipes in when the parent box is hovered or linked.
// With `lens`, <LiquidLens/> shows the wire only inside a liquid blob that
// follows the cursor.

export default function Wire({ as: Tag = 'span', children, className = '', lens = false, id }) {
  const text = typeof children === 'string' ? children : '';
  return (
    <Tag className={`wt${lens ? ' is-lens' : ''}${className ? ` ${className}` : ''}`} id={id}>
      <span className="wt-solid">{children}</span>
      <span className="wt-wire" aria-hidden="true" data-text={text} />
    </Tag>
  );
}
