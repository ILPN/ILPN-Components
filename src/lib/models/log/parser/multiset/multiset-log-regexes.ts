export const MULTIPLICITY = /[1-9]\d*\s*/;
export const IDENTIFIER = /\w+/;
export const STAR = /\*\s*/;
export const PLUS = /\+\s*/;
export const WS = /\s+/;

export const LOG_TRACE = new RegExp(
    `(?:${MULTIPLICITY.source}${STAR.source})?${IDENTIFIER.source}(?:${WS.source}${IDENTIFIER.source})*`
);

export const EVENTLOG = new RegExp(
    `^\\s*${LOG_TRACE.source}(?:${WS.source}${PLUS.source}${LOG_TRACE.source})*$`
);
