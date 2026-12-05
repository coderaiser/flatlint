import {createTest} from '#test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-arrow', plugin],
    ],
});

test('flatlint: add-missing-arrow: report', (t) => {
    t.report('add-missing-arrow', `Add missing '=>'`);
    t.end();
});

test('flatlint: add-missing-arrow: transform', (t) => {
    t.transform('add-missing-arrow');
    t.end();
});

test('flatlint: add-missing-arrow: no report: method', (t) => {
    t.noReport('method');
    t.end();
});

test('flatlint: add-missing-arrow: transform: property', (t) => {
    t.transform('property');
    t.end();
});

test('flatlint: add-missing-arrow: transform: object', (t) => {
    t.transform('object');
    t.end();
});

test('flatlint: add-missing-arrow: no report: class', (t) => {
    t.noReport('class');
    t.end();
});

test('flatlint: add-missing-arrow: no report: call', (t) => {
    t.noReport('call');
    t.end();
});

test('flatlint: add-missing-arrow: no transform: function-declaration', (t) => {
    t.noTransform('function-declaration');
    t.end();
});

test('flatlint: add-missing-arrow: no report: getter', (t) => {
    t.noReport('getter');
    t.end();
});

test('flatlint: add-missing-arrow: no report: function', (t) => {
    t.noReport('function');
    t.end();
});

test('flatlint: add-missing-arrow: transform: destructured-param', (t) => {
    t.transform('destructured-param');
    t.end();
});
