import {TestBed} from '@angular/core/testing';
import {MultisetLogParserService} from './multiset-log-parser.service';
import {Trace} from "../../model/trace";

describe('MultisetLogParserService', () => {
    let service: MultisetLogParserService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(MultisetLogParserService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should parse minimal event log', () => {
        expect(service).toBeTruthy();
        let r = service.parse("A");
        expect(r).toBeDefined();
        expect(Array.isArray(r)).toBe(true);
        r = r as Array<Trace>;
        expect(r.length).toBe(1);
        const t = r[0];
        expect(t).toBeDefined();
        expect(t.frequency).toBe(1);
        expect(t.length()).toBe(1);
        expect(t.get(0)).toBe("A");
    });

    it('should parse trace', () => {
        expect(service).toBeTruthy();
        let r = service.parse("A B C");
        expect(r).toBeDefined();
        expect(Array.isArray(r)).toBe(true);
        r = r as Array<Trace>;
        expect(r.length).toBe(1);
        const t = r[0];
        expect(t).toBeDefined();
        expect(t.frequency).toBe(1);
        expect(t.length()).toBe(3);
        expect(t.get(0)).toBe("A");
        expect(t.get(1)).toBe("B");
        expect(t.get(2)).toBe("C");
    });

    it('should parse trace with multiplicity', () => {
        expect(service).toBeTruthy();
        let r = service.parse("5* A B C");
        expect(r).toBeDefined();
        expect(Array.isArray(r)).toBe(true);
        r = r as Array<Trace>;
        expect(r.length).toBe(1);
        const t = r[0];
        expect(t).toBeDefined();
        expect(t.frequency).toBe(5);
        expect(t.length()).toBe(3);
        expect(t.get(0)).toBe("A");
        expect(t.get(1)).toBe("B");
        expect(t.get(2)).toBe("C");
    });

    it('should parse multiset event log', () => {
        expect(service).toBeTruthy();
        let r = service.parse(`
 A B C +
 2*A B+
 5  *  hello  world
`);
        expect(r).toBeDefined();
        expect(Array.isArray(r)).toBe(true);
        r = r as Array<Trace>;
        expect(r.length).toBe(3);
        const t1 = r[0];
        expect(t1).toBeDefined();
        expect(t1.frequency).toBe(1);
        expect(t1.length()).toBe(3);
        expect(t1.get(0)).toBe("A");
        expect(t1.get(1)).toBe("B");
        expect(t1.get(2)).toBe("C");
        const t2 = r[1];
        expect(t2).toBeDefined();
        expect(t2.frequency).toBe(2);
        expect(t2.length()).toBe(2);
        expect(t2.get(0)).toBe("A");
        expect(t2.get(1)).toBe("B");
        const t3 = r[2];
        expect(t3).toBeDefined();
        expect(t3.frequency).toBe(5);
        expect(t3.length()).toBe(2);
        expect(t3.get(0)).toBe("hello");
        expect(t3.get(1)).toBe("world");
    });
});
