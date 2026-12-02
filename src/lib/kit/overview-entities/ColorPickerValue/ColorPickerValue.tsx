import React from 'react';

import type {JsonSchemaString, NodeEntity} from '../../../core';
import {EmptyEntityValue, EntityContainer, LongValue, type LongValueProps} from '../../components';
import {block} from '../../utils';

import './ColorPickerValue.scss';

const b = block('color-picker-value');

export interface ColorPickerValueProps extends Omit<LongValueProps, 'value'> {}

export const ColorPickerValue: NodeEntity<JsonSchemaString, ColorPickerValueProps> = ({
    input,
    props,
    qa = input.name,
    settings,
}) => {
    if (!input.value) {
        return <EmptyEntityValue />;
    }

    return (
        <EntityContainer
            className={b()}
            width="fit"
            fill="populated"
            direction="row"
            gap="spacing-1"
            alignItems="center"
        >
            <LongValue variant={settings?.textVariant} qa={qa} {...props} value={input.value} />
            {typeof CSS !== 'undefined' &&
            typeof CSS.supports === 'function' &&
            CSS.supports('color', input.value) ? (
                <span className={b('preview')} style={{backgroundColor: input.value}} />
            ) : null}
        </EntityContainer>
    );
};
