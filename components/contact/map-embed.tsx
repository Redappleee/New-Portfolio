export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border">
      <iframe
        title="Map"
        src="https://www.google.com/maps?q=Lucknow,+Uttar+Pradesh,+India&output=embed"
        className="h-[320px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
