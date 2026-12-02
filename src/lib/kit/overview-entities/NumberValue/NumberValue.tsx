import React from 'react';

import isNumber from 'lodash/isNumber';

import type {JsonSchemaNumber, NodeEntity} from '../../../core';
import {EmptyEntityValue, EntityContainer, LongValue, type LongValueProps} from '../../components';

export interface NumberValueProps extends Omit<LongValueProps, 'value'> {}

export const NumberValue: NodeEntity<JsonSchemaNumber, NumberValueProps> = ({
    input,
    props,
    qa = input.name,
    settings,
}) => {
    if (!isNumber(input.value)) {
        return <EmptyEntityValue />;
    }

    return (
        <EntityContainer width="fit" fill="populated">
            <LongValue variant={settings?.textVariant} qa={qa} {...props} value={input.value} />
        </EntityContainer>
    );
};
