type LeafAccentProps = {
  src: string;
  className?: string;
};

const LeafAccent = ({ src, className = "" }: LeafAccentProps) => (
  <img
    src={src}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    draggable={false}
    className={className}
  />
);

export default LeafAccent;
