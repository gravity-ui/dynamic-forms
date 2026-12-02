import React from 'react';

import {Switch, type SwitchProps} from '@gravity-ui/uikit';

import type {JsonSchemaBoolean, NodeEntity} from '../../../core';
import {EntityContainer} from '../../components';
import {block, getBooleanValidationState} from '../../utils';

import './SwitchInput.scss';

const b = block('switch-input');

export interface SwitchInputProps
    extends Omit<SwitchProps, 'checked' | 'onFocus' | 'onBlur' | 'onChange' | 'onUpdate'> {}

export const SwitchInput: NodeEntity<JsonSchemaBoolean, SwitchInputProps> = ({
    input,
    meta,
    props,
    qa = input.name,
    schema,
    settings,
}) => {
    const {onBlur, onChange, onFocus, value} = input;
    const {disabled} = schema.nodeParameters?.flags || {};

    const onUpdate = React.useCallback(
        (value: boolean) => {
            onFocus();
            onChange(value);
            onBlur();
        },
        [onBlur, onChange, onFocus],
    );

    const size = (() => {
        let result = settings?.size;

        if (result === 'xl') {
            result = 'l';
        }

        if (result === 'l') {
            result = 'm';
        }

        return result;
    })();

    return (
        <EntityContainer
            width="fit"
            className={b({error: getBooleanValidationState(meta), size: settings?.size})}
            justifyContent="center"
        >
            <Switch
                disabled={disabled || schema.readOnly}
                size={size}
                qa={qa}
                {...props}
                checked={value ?? false}
                onFocus={onFocus}
                onBlur={onBlur}
                onUpdate={onUpdate}
            />
        </EntityContainer>
    );
};
