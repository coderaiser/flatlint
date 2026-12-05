import {
    colon,
    closeCurlyBrace,
    isIdentifier,
    isOneOfIdentifiers,
    isPunctuator,
    openCurlyBrace,
} from '#types';

export const report = () => `Add missing '=>'`;

export const match = () => ({
    '(__args) {': (vars, path) => {
        const current = path.getPrev();
        
        if (isOneOfIdentifiers(current, ['if', 'function']))
            return false;
        
        if (isIdentifier(current))
            return false;
        
        for (const current of path.getAllPrev()) {
            if (isOneOfIdentifiers(current, ['if', 'function']))
                return false;
        }
        
        if (isPunctuator(current, colon))
            return true;
        
        return !isPunctuator(current, openCurlyBrace);
    },
    ') = {': (vars, path) => {
        let depth = 0;
        
        for (const current of path.getAllPrev()) {
            if (isPunctuator(current, closeCurlyBrace))
                depth++;
            else if (isPunctuator(current, openCurlyBrace))
                depth--;
            
            if (depth === 0 && isPunctuator(current, colon))
                return true;
        }
        
        return false;
    },
});
export const replace = () => ({
    '(__args) {': '(__args) => {',
    ') = ({': ') => ({',
    ') = {': ') => {',
});
