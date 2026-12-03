import {createTest} from '#test';
import * as plugin from './index.js';
import * as applyImportFrom from '../apply-import-from/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-comma', plugin],
    ],
});

test('flatlint: add-missing-comma: report', (t) => {
    t.report('add-missing-comma', `Add missing comma`);
    t.end();
});

test('flatlint: add-missing-comma: transform', (t) => {
    t.transform('add-missing-comma');
    t.end();
});

test('flatlint: add-missing-comma: transform: method', (t) => {
    t.transform('method');
    t.end();
});

test('flatlint: add-missing-comma: transform: call', (t) => {
    t.transform('call');
    t.end();
});

test('flatlint: add-missing-comma: transform: call-value', (t) => {
    t.transform('call-value');
    t.end();
});

test('flatlint: add-missing-comma: no report: await', (t) => {
    t.noReport('await');
    t.end();
});

test('flatlint: add-missing-comma: no report: as', (t) => {
    t.noReport('as');
    t.end();
});

test('flatlint: add-missing-comma: no report: for-of', (t) => {
    t.noReport('for-of');
    t.end();
});

test('flatlint: add-missing-comma: no transform: template', (t) => {
    t.noTransform('template');
    t.end();
});

test('flatlint: add-missing-comma: no report: typeof', (t) => {
    t.noReport('typeof');
    t.end();
});

test('flatlint: add-missing-comma: no report: yield', (t) => {
    t.noReport('yield');
    t.end();
});

test('flatlint: add-missing-comma: no report: else', (t) => {
    t.noReport('else');
    t.end();
});

test('flatlint: add-missing-comma: no report: throw', (t) => {
    t.noReport('throw');
    t.end();
});

test('flatlint: add-missing-comma: no report: new', (t) => {
    t.noReport('new');
    t.end();
});

test('flatlint: add-missing-comma: transform: object', (t) => {
    t.transform('object');
    t.end();
});

test('flatlint: add-missing-comma: no transform: const', (t) => {
    t.noTransform('const');
    t.end();
});

test('flatlint: add-missing-comma: no report: interface', (t) => {
    t.noReport('interface');
    t.end();
});

test('flatlint: add-missing-comma: no transform: class', (t) => {
    t.noTransform('class');
    t.end();
});

test('flatlint: add-missing-comma: no transform: declare', (t) => {
    t.noTransform('declare');
    t.end();
});

test('flatlint: add-missing-comma: no transform: import', (t) => {
    t.noTransform('import');
    t.end();
});

test('flatlint: add-missing-comma: no transform: export', (t) => {
    t.noTransform('export');
    t.end();
});

test('flatlint: add-missing-comma: no transform: broken-quote', (t) => {
    t.noTransform('broken-quote');
    t.end();
});

test('flatlint: add-missing-comma: transform: property', (t) => {
    t.transform('property');
    t.end();
});

test('flatlint: add-missing-comma: transform: apply-import-from', (t) => {
    t.transform('apply-import-from', {
        applyImportFrom,
    });
    t.end();
});

test('flatlint: add-missing-comma: no transform: tagged-template', (t) => {
    t.noTransform('tagged-template');
    t.end();
});

test('flatlint: add-missing-comma: no report: member', (t) => {
    t.noReport('member');
    t.end();
});

test('flatlint: add-missing-comma: no report: assign', (t) => {
    t.noReport('assign');
    t.end();
});

test('flatlint: add-missing-comma: no report: instanceof', (t) => {
    t.noReport('instanceof');
    t.end();
});
