import TransitionLink from "./TransitionLink";

/** Yellow "ready to start?" strip used at the bottom of inner pages. */
export default function OrderCta({ text }: { text: string }) {
  return (
    <div className="order-wrap fl-wrap color-bg single-wrap">
      <div className="row">
        <div className="col-md-8">
          <h4>{text}</h4>
        </div>
        <div className="col-md-4">
          <TransitionLink href="/contact/" className="ord-link">
            Get In Touch
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
