import {Injectable} from '@angular/core';
import {Parser} from "../../../../utility/parsing/parser";
import {Trace} from "../../model/trace";
import {EVENTLOG, PLUS, STAR, WS} from "./multiset-log-regexes";
import {LogEvent} from "../../model/logEvent";

@Injectable({
    providedIn: 'root'
})
export class MultisetLogParserService implements Parser<Array<Trace>> {

    constructor() {
    }

    public parse(text: string): Array<Trace> | undefined {
        if (!EVENTLOG.test(text)) {
            console.error('The provided multiset representation of an event log contains syntax errors and could not be parsed.', text);
            return undefined;
        }
        return text.split(PLUS).map(trace_text => this.parseTrace(trace_text.trim()));
    }

    protected parseTrace(text: string): Trace {
        const mt = text.split(STAR);
        const events = this.parseEvents(mt[mt.length - 1]);
        return new Trace(events, mt.length > 1 ? parseInt(mt[0]) : 1);
    }

    protected parseEvents(text: string): Array<LogEvent> {
        return text.trim().split(WS).map(w => new LogEvent(w));
    }
}
