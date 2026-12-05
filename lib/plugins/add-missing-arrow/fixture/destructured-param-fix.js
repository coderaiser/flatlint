export const match = () => ({
    'const __a = (__b) => __b.__c()': ({__a, __c}) => {
        if (__a.name !== __c.name)
            return false;
        return types[__a.name];
    },
});
