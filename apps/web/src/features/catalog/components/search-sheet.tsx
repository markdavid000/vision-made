"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useRef, useState } from "react";
import { useOverlay } from "@/hooks/use-overlay";
import { catalogCopy } from "../copy";
import { searchPieces } from "../lib/search";
import type { SearchEntry } from "../types";
import { SearchIcon } from "./search-icon";

interface SearchSheetProps {
  entries: readonly SearchEntry[];
}

export function SearchSheet({ entries }: SearchSheetProps) {
  const { search } = catalogCopy;
  const page = usePathname();
  const { dialog, phase, open, close, choose, onCancel } = useOverlay(page);
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const found = searchPieces(entries, query);

  const start = () => {
    setQuery("");
    open();
    field.current?.focus({ preventScroll: true });
  };
  const closeFromOutside = (event: MouseEvent) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        aria-label={search.open}
        aria-haspopup="dialog"
        aria-expanded={phase !== "closed"}
        onClick={start}
        className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-3 font-medium tracking-tight transition-colors hover:text-accent"
      >
        <SearchIcon />
        <span className="hidden md:inline">{search.open}</span>
      </button>
      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-label={search.open}
        data-phase={phase}
        data-lenis-prevent=""
        onCancel={onCancel}
        onClick={closeFromOutside}
        className="search-sheet"
      >
        <div className="search-panel flex flex-col bg-background text-foreground">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              field.current?.blur();
            }}
            className="flex shrink-0 items-center gap-3 border-b-2 border-foreground px-4 pt-2 md:mx-8 md:px-0 md:pt-6"
          >
            <input
              ref={field}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              aria-label={search.field}
              placeholder={search.hint}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-16 min-w-0 flex-1 bg-transparent text-3xl font-medium tracking-tighter outline-none placeholder:text-muted md:h-24 md:text-6xl"
            />
            <button
              type="button"
              onClick={close}
              className="-mr-2 h-11 cursor-pointer px-2 font-medium tracking-tight transition-colors hover:text-accent"
            >
              {search.close}
            </button>
          </form>
          <p role="status" className="sr-only">
            {query.trim() ? catalogCopy.pieces(found.length) : ""}
          </p>
          <div
            data-scroll-area=""
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-8 md:py-6"
          >
            {found.length === 0 ? (
              <p className="py-6 text-xl leading-snug tracking-tight md:text-3xl">{search.none}</p>
            ) : (
              <ul className="grid gap-x-8 gap-y-3 md:grid-cols-3 md:gap-y-5">
                {found.map((entry) => (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      transitionTypes={["sheet"]}
                      onNavigate={() => choose(entry.href)}
                      className="group flex items-center gap-4 transition-colors hover:text-accent"
                    >
                      <span className="relative block h-24 w-18 shrink-0 overflow-hidden bg-tone md:h-32 md:w-24">
                        <Image
                          src={entry.photo}
                          alt=""
                          fill
                          sizes="6rem"
                          className="object-cover mix-blend-multiply"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-lg leading-tight font-medium tracking-tight md:text-xl">
                          {entry.name}
                        </span>
                        <span className="mt-1 block">{entry.price}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
