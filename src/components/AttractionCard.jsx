import Icon from "./Icon.jsx";

function AttractionCard({ image, tag, title, text, icon1, info1, icon2, info2 }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded bg-secondary/80 px-2 py-1 text-label-md text-white">
          {tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-title-md">{title}</h3>
          <p className="mt-1 text-body-sm text-neutral">{text}</p>
        </div>

        <div className="mt-3 flex items-center gap-3 text-label-md text-neutral">
          <span className="flex items-center gap-1">
            <Icon name={icon1} size={16} />
            {info1}
          </span>
          <span className="flex items-center gap-1">
            <Icon name={icon2} size={16} />
            {info2}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AttractionCard;
