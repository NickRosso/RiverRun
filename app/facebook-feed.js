"use client";

import { useEffect, useRef, useState } from "react";

const feedHeight = 610;

export default function FacebookFeed({ pageUrl }) {
  const container = useRef(null);
  const [width, setWidth] = useState(0);

  // Facebook sizes the posts only when the iframe loads. Wait for a resize
  // to finish before requesting another feed at the new width.
  useEffect(() => {
    const element = container.current;
    const measure = () => setWidth(Math.min(500, element.clientWidth));
    measure();
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 200);
    });
    observer.observe(element);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const params = new URLSearchParams({
    href: pageUrl,
    // The newer tabs=timeline returns only the page header for River Run.
    show_posts: "true",
    width: String(width),
    height: String(feedHeight),
    small_header: "true",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "false",
  });

  return (
    <div ref={container}>
      {width >= 180 && (
        <iframe
          title="River Run Ranch and Animal Rescue Facebook posts"
          src={`https://www.facebook.com/plugins/page.php?${params}`}
          width={width}
          height={feedHeight}
          loading="lazy"
          allow="encrypted-media"
        />
      )}
    </div>
  );
}
