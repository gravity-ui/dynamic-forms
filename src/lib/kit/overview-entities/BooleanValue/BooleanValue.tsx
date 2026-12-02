import React from 'react';

import type {TextProps} from '@gravity-ui/uikit';
import isBoolean from 'lodash/isBoolean';

import type {JsonSchemaBoolean, NodeEntity} from '../../../core';
import {EmptyEntityValue, EntityContainer, LongValue, type LongValueProps} from '../../components';

export interface BooleanValueProps extends Omit<LongValueProps, 'value'> {
    valueDescriptions?: {
        true?: string;
        false?: string;
    };
    viewColor?: {
        true?: TextProps['color'];
        false?: TextProps['color'];
    };
}

export const BooleanValue: NodeEntity<JsonSchemaBoolean, BooleanValueProps> = ({
    input,
    props,
    qa = input.name,
    settings,
}) => {
    const {valueDescriptions, viewColor, ...entityRestProps} = props;

    if (!isBoolean(input.value)) {
        return <EmptyEntityValue />;
    }

    const stringValue = String(input.value) as 'true' | 'false';
    let value: string = stringValue;
    let color = entityRestProps.color;

    if (valueDescriptions?.[stringValue]) {
        value = valueDescriptions[stringValue];
    }

    if (viewColor?.[stringValue]) {
        color = viewColor[stringValue];
    }

    return (
        <EntityContainer width="fit" fill="populated">
            <LongValue
                variant={settings?.textVariant}
                qa={qa}
                {...entityRestProps}
                value={value}
                color={color}
            />
        </EntityContainer>
    );
};
