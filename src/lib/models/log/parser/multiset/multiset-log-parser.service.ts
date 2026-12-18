import {Injectable} from '@angular/core';
import {Parser} from "../../../../utility/parsing/parser";
import {Trace} from "../../model/trace";

@Injectable({
    providedIn: 'root'
})
export class MultisetLogParserService implements Parser<Array<Trace>> {

    constructor() {
    }

    parse(text: string): Array<Trace> | undefined {
        text = text.replace(/\n|\r/g, " ")
        const result: string[][] = text.split("+").map(rawTrace => {
            rawTrace = rawTrace.trim()
            return rawTrace.split(" ").filter(event => event !== "")
        })
    }
}
