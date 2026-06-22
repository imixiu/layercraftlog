import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.redirect("https://layercraftlog.com/sitemap/sitemapindex.xml", 301);
}
