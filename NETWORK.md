# Network Analysis

Live site: https://missonless.github.io/SDG-Local-Impact/

Tested on 20 December 2026 in Chrome DevTools (Network tab).

## 1. The page request

- Method: GET
- Status code: 200 OK

The browser asks the server for the page at `https://missonless.github.io/SDG-Local-Impact/`, and the server answers 200, which means "found, here it is". The reply is the HTML of my `index.html`.

![Page request](images/page-request.png)

## 2. The data.json request

- Method: GET
- Status code: 200 OK
- Type shown in DevTools: fetch
- Initiator: `script.js`, line 46

This request is not made by the browser on its own. It is made by my `fetch("data.json")` call in `script.js`, after the page has loaded. The JSON holds the 15 college records, and the page builds the cards from it. Both requests have the same Remote Address, because both files come from the same GitHub Pages server.

![data.json request](images/data-request.png)

## 3. Three response headers

These are from the response to the page request.

| Header | Value I saw | What it means |
|--------|-------------|---------------|
| Content-Type | `text/html; charset=utf-8` | The file is an HTML page and the text uses UTF-8, so the browser knows how to read it. |
| Cache-Control | `max-age=600` | The browser may reuse its saved copy for 600 seconds (10 minutes) before asking the server again. |
| Server | `GitHub.com` | The page was served by GitHub's servers. |

Other headers in the response that I found useful: `Content-Encoding: gzip` (the server compressed the page to send less data), `ETag` and `Last-Modified` (used to check whether the file changed), and `Strict-Transport-Security` (tells the browser to use HTTPS only).

![Response headers](images/response-headers.png)

## 4. Second load

On the second load the page request showed status **304**, and its size was only 0.2 kB. `style.css` and `script.js` came from the memory cache, and `data.json` came from the disk cache. Their time was 0 ms to 1 ms.

A 304 means "Not Modified". The browser asked the server whether the page had changed since its saved copy, using the `ETag` and `Last-Modified` values from the first load. The server said no, so it did not send the whole page again, only a tiny reply, and the browser used its saved copy. The CSS, JS and JSON did not need a network request at all because the browser still had them saved. This makes the page load faster and uses less data. The first load was different, because nothing was saved yet, so every file had to be downloaded.

![Second load](images/second-load.png)

## 5. Anatomy of my page URL

`https://missonless.github.io/SDG-Local-Impact/`

- **Scheme:** `https`. It tells the browser to use HTTP over an encrypted connection (TLS), on port 443.
- **Host:** `missonless.github.io`. It is the name of the server. `github.io` is GitHub's domain for Pages sites, and `missonless` is my GitHub username.
- **Path:** `/SDG-Local-Impact/`. It points to my repository's site on that host. Because the path ends with a slash and there is no file name, the server sends the default page, `index.html`.

## 6. DNS result

Command: `nslookup missonless.github.io`

![nslookup result](images/nslookup.png)

DNS turns a name into IP addresses, because browsers connect to addresses, not names. The lookup returned four IPv4 addresses (`185.199.108.153` to `185.199.111.153`) and four IPv6 addresses (`2606:50c0:8000::153` to `2606:50c0:8003::153`). Several are listed because GitHub serves many sites from a group of servers. The answer was marked "non-authoritative", which means it came from a DNS server's cache, not from the server that owns the domain. The IPv6 address `2606:50c0:8000::153` is the same as the Remote Address in my DevTools screenshots, so my browser connected to one of these servers.

## 7. Static or dynamic?

My site is **static**. GitHub Pages stores my files (`index.html`, `style.css`, `script.js`, `data.json`) and sends them as they are to every visitor. No code runs on the server, and there is no database. The search, filter, sort and form all run in the visitor's browser with JavaScript. The favourites and added places are saved in the visitor's own localStorage, not on the server. The site would be dynamic if a server program built each page on request or stored visitors' data, for example with Node.js and a database.
