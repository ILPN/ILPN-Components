import {Injectable} from '@angular/core';
import {Trace} from "../model/trace";
import {Parser} from "../../../utility/parsing/parser";
import {MultisetLogParserService} from "./multiset/multiset-log-parser.service";
import {XesLogParserService} from "./xes/xes-log-parser.service";

@Injectable({
    providedIn: 'root'
})
export class LogParserService implements Parser<Array<Trace>> {

    constructor(protected _multisetParser: MultisetLogParserService,
                protected _xesParser: XesLogParserService) {
    }

    parse(text: string): Array<Trace> | undefined {
        const trimmed = text.trimStart();
        const firstChar = trimmed.charAt(0);
        if (firstChar.match(/\w|\d/)) {
            return this._multisetParser.parse(text);
        }
        switch (firstChar) {
            case '<':
                return this._xesParser.parse(text);
            default:
                console.error('provided text does not match any supported event log format. Event log cannot be parsed.', text);
                return undefined;
        }
    }
}
