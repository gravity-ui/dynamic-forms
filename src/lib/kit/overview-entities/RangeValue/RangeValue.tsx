import React from 'react';

import {Text} from '@gravity-ui/uikit';
import isNumber from 'lodash/isNumber';

import type {JsonSchemaObject, NodeEntity} from '../../../core';
import {EmptyEntityValue, EntityContainer, LongValue, type LongValueProps} from '../../components';
import {DASH} from '../../constants';

export interface RangeValueProps extends Omit<LongValueProps, 'value'> {
    propertyKeys?: [string, string];
    separator?: string;
}

export const RangeValue: NodeEntity<JsonSchemaObject, RangeValueProps> = ({
    input,
    props,
    qa = input.name,
    settings,
}) => {
    const {propertyKeys, separator = DASH, ...restProps} = props;
    const [fromKey, toKey] = propertyKeys || ['from', 'to'];

    const from = input.value?.[fromKey];
    const to = input.value?.[toKey];

    if (!isNumber(from) || !isNumber(to)) {
        return <EmptyEntityValue />;
    }

    return (
        <EntityContainer
            width="fit"
            fill="populated"
            direction="row"
            gap="spacing-half"
            alignItems="center"
        >
            <LongValue
                variant={settings?.textVariant}
                qa={`${qa}.${fromKey}`}
                {...restProps}
                value={from}
            />
            <Text variant={settings?.textVariant} color="secondary">
                {separator}
            </Text>
            <LongValue
                variant={settings?.textVariant}
                qa={`${qa}.${toKey}`}
                {...restProps}
                value={to}
            />
        </EntityContainer>
    );
};
