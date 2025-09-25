export const bgClasses = (pathname) => {
  if (pathname === "/" || pathname.startsWith("/genres")) {
    return "bg-gradient-to-b from-gray-50 via-gray-100/50 to-transparent";
  }
  if (pathname.startsWith("/artists")) {
    return "bg-gradient-to-b from-gray-100 via-gray-200/40 to-transparent";
  }
  if (pathname.startsWith("/albums")) {
    return "bg-gradient-to-b from-gray-50 via-gray-150/30 to-transparent";
  }
  if (pathname.startsWith("/songs")) {
    return "bg-gradient-to-b from-gray-100 via-gray-200/50 to-transparent";
  }
  if (pathname.startsWith("/admin")) {
    return "bg-gradient-to-b from-gray-50 via-gray-100/40 to-transparent";
  }
  return "bg-gray-50";
};
