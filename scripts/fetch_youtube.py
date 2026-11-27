"""Save the newest video from a YouTube channel to latest.json.

Run by the "Update latest video" GitHub Action every few hours,
so the Updates page always shows your newest upload.
"""
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime

CHANNEL_ID = "UCsStW12Qp8nF1jiJDd6ZZXg"
FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID
NS = {
    "a": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}


def short_views(n):
    if n >= 1_000_000:
        return f"{n / 1_000_000:.1f}M views".replace(".0M", "M")
    if n >= 1_000:
        return f"{n / 1_000:.1f}K views".replace(".0K", "K")
    return f"{n} views"


def main(out_path="latest.json"):
    req = urllib.request.Request(FEED, headers={"User-Agent": "portfolio-updater"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())

    entry = root.find("a:entry", NS)
    if entry is None:
        print("No videos found; leaving latest.json unchanged.")
        return

    stats = entry.find("media:group/media:community/media:statistics", NS)
    views = int(stats.get("views", 0)) if stats is not None else 0
    published = datetime.fromisoformat(entry.find("a:published", NS).text)

    latest = {
        "youtube": {
            "videoId": entry.find("yt:videoId", NS).text,
            "title": entry.find("a:title", NS).text,
            "date": published.strftime("%b %d, %Y").replace(" 0", " "),
            "views": short_views(views),
        }
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(latest, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print("Latest video:", latest["youtube"]["title"])


if __name__ == "__main__":
    main(*sys.argv[1:])
