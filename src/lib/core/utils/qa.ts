import isString from 'lodash/isString';

/** Minimal schema shape the helper reads; any `JsonSchema` variant is assignable to it. */
export type QaSchemaLike = {nodeParameters?: {qa?: string}};

// QA base: `name` if `nodeParameters.qa` is unset or '', `${qa}-${index}` for array items, else `qa`.
export const getQaBase = (name: string, schema: QaSchemaLike | undefined): string => {
    const qa = schema?.nodeParameters?.qa;

    if (!isString(qa) || qa === '') {
        return name;
    }

    const itemIndex = /\[(\d+)\]$/.exec(name)?.[1];

    return itemIndex === undefined ? qa : `${qa}-${itemIndex}`;
};
