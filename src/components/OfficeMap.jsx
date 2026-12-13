import Icon from "./Icon.jsx";

function OfficeMap() {
  return (
    <section className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-title-md">
          <Icon name="map" size={20} className="text-primary" />
          San Francisco Studio
        </p>
        <span className="text-body-sm text-neutral">Drop-ins by appointment</span>
      </div>

      <div className="relative mt-3 h-52 overflow-hidden rounded-xl">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHUXzRdQne6Sfv4xcyDtlHns9T_BzFiqAjG7CKGZElS7JCmTELGLvBdDhhXktnCTmX1r60ABJsv1nmAZ6yubu_GxH8dXtGH9PXQyYTZXK3CtjJeoCOjvhgAfAfGiymshEjgs1PW9gshOnP63Uk1vAakpTDzuKIBvRv4mymgOYVbg5r4QMnJ5xpAafIAfPxNkEoQlO3SbjJH0lptxxjN4z9Ep5-VdhenQMmfP8ShrUrJHVigzGLsVo"
          alt="San Francisco map"
          className="h-full w-full object-cover"
        />
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-xl bg-secondary/85 p-3 text-white">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
              <Icon name="navigation" size={18} />
            </div>
            <div>
              <p className="text-label-md">Financial District / Embarcadero</p>
              <p className="text-body-sm text-secondary-100">Valet parking & transit adjacent</p>
            </div>
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            className="rounded-lg bg-white px-3 py-1 text-label-md text-secondary hover:bg-tertiary"
          >
            Directions
          </a>
        </div>
      </div>
    </section>
  );
}

export default OfficeMap;
