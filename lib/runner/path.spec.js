import {test} from 'supertape';
import {parse} from '#parser';
import {createPath} from './path.js';

const isEqualToB = (a) => a.value === 'b';
const isMatchd = (a) => a.value === 'd';

const isTarget = (a) => a.value === 'c';
const matchValue = (a) => a.value === 'e';

test('flatlint: runner: path', (t) => {
    const tokens = parse('cons a = 3');
    const {isNextCompareAll} = createPath({
        tokens,
    });
    
    const is = isNextCompareAll('const __a = __b');
    
    t.ok(is);
    t.end();
});

test('flatlint: runner: path: isInsideRoundBraces', (t) => {
    const tokens = parse('f(g(1), [a, b], {c: d}, e)');
    const start = tokens.findIndex(matchValue);
    
    const {isInsideRoundBraces} = createPath({
        tokens,
        start,
    });
    
    t.ok(isInsideRoundBraces());
    t.end();
});

test('flatlint: runner: path: isInsideRoundBraces: square', (t) => {
    const tokens = parse('f((a), [b, c])');
    const start = tokens.findIndex(isTarget);
    
    const {isInsideRoundBraces} = createPath({
        tokens,
        start,
    });
    
    t.notOk(isInsideRoundBraces());
    t.end();
});

test('flatlint: runner: path: isInsideRoundBraces: top level', (t) => {
    const tokens = parse('f(a); b');
    const start = tokens.findIndex(isEqualToB);
    
    const {isInsideRoundBraces} = createPath({
        tokens,
        start,
    });
    
    t.notOk(isInsideRoundBraces());
    t.end();
});

test('flatlint: runner: path: isInsideSquareBraces', (t) => {
    const tokens = parse('f((a), [b, {c}, d])');
    const start = tokens.findIndex(isMatchd);
    
    const {isInsideSquareBraces} = createPath({
        tokens,
        start,
    });
    
    t.ok(isInsideSquareBraces());
    t.end();
});

test('flatlint: runner: path: isInsideSquareBraces: round', (t) => {
    const tokens = parse('f([a], b)');
    const start = tokens.findIndex(isEqualToB);
    
    const {isInsideSquareBraces} = createPath({
        tokens,
        start,
    });
    
    t.notOk(isInsideSquareBraces());
    t.end();
});
