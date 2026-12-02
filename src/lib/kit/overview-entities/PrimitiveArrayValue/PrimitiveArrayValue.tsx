import React from 'react';

import type {JsonSchemaArray, NodeEntity} from '../../../core';
import {getQaBase} from '../../../core';
import {EmptyEntityValue, EntityContainer, LongValue, type LongValueProps} from '../../components';

export interface PrimitiveArrayValueProps extends Omit<LongValueProps, 'value'> {
    direction?: 'column' | 'row';
    enumDescriptions?: Record<string, string>;
}

export const PrimitiveArrayValue: NodeEntity<JsonSchemaArray, PrimitiveArrayValueProps> = ({
    input,
    schema,
    props,
    qa = input.name,
    settings,
}) => {
    const {direction = 'row', enumDescriptions, ...restProps} = props;

    const values = React.useMemo(() => {
        if (!Array.isArray(input.value)) {
            return [];
        }

        return input.value.map((item) => {
            const stringValue = String(item);

            return enumDescriptions?.[stringValue] || stringValue;
        });
    }, [enumDescriptions, input.value]);

    if (!values.length) {
        return <EmptyEntityValue />;
    }

    if (direction === 'column') {
        return (
            <EntityContainer width="fit" fill="populated" gap="spacing-half">
                {values.map((item, index) => (
                    <LongValue
                        variant={settings?.textVariant}
                        qa={getQaBase(
                            `${input.name}[${index}]`,
                            Array.isArray(schema.items) ? schema.items[index] : schema.items,
                        )}
                        {...restProps}
                        key={`${item}-${index}`}
                        value={item}
                    />
                ))}
            </EntityContainer>
        );
    }

    return (
        <EntityContainer width="fit" fill="populated">
            <LongValue
                variant={settings?.textVariant}
                qa={qa}
                {...restProps}
                value={values.join(', ')}
            />
        </EntityContainer>
    );
};
