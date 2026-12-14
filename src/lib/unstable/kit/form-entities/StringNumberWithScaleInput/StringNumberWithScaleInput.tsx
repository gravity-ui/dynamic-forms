import React from 'react';

import {Select, TextInput, type TextInputProps} from '@gravity-ui/uikit';
import Decimal from 'decimal.js';

import {type JsonSchemaString, type NodeEntity, isStringNumber} from '../../../core';
import {EntityContainer} from '../../components';
import {block, getBooleanValidationState, getValidationState} from '../../utils';

import './StringNumberWithScaleInput.scss';

const b = block('string-number-with-scale-input');

export interface StringNumberWithScaleInputProps
    extends Omit<
        TextInputProps,
        | 'defaultValue'
        | 'value'
        | 'onFocus'
        | 'onBlur'
        | 'onChange'
        | 'onUpdate'
        | 'errorMessage'
        | 'validationState'
        | 'qa'
    > {
    defaultType?: string;
    viewType?: string;
    scale?: Record<string, {title: string; factor: string}>;
}

export const StringNumberWithScaleInput: NodeEntity<
    JsonSchemaString,
    StringNumberWithScaleInputProps
> = ({input, meta, props, schema, settings}) => {
    const {name, onBlur, onChange, onFocus, value: inputValue} = input;
    const {defaultType, viewType, scale, ...restEntityProps} = props;
    const {disabled} = schema.nodeParameters?.flags || {};

    const scaleKit = React.useMemo(() => {
        if (scale) {
            const preparedScale: Record<string, {title: string; factor: string}> = {};
            let minScaleLength = 0;

            Object.entries(scale).forEach(([key, value]) => {
                if (isStringNumber(value.factor)) {
                    preparedScale[key] = value;

                    if ((value.title || key).length * 12 > minScaleLength) {
                        minScaleLength = (value.title || key).length * 12;
                    }
                }
            });

            if (defaultType && preparedScale[defaultType]) {
                return {
                    scale: preparedScale,
                    defaultType,
                    viewType: viewType && preparedScale[viewType] ? [viewType] : [defaultType],
                    minScaleLength: `${minScaleLength + 60}px`,
                };
            }
        }

        return null;
    }, [defaultType, viewType, scale]);

    const [scaleValue, setScaleValue] = React.useState(() => {
        if (!scaleKit || (viewType && scaleKit.scale[viewType]) || !isStringNumber(inputValue)) {
            return scaleKit?.viewType || [];
        }

        let initialType = scaleKit.defaultType;
        for (const [type, {factor}] of Object.entries(scaleKit.scale)) {
            if (
                new Decimal(factor).gt(scaleKit.scale[initialType].factor) &&
                new Decimal(inputValue).gte(factor)
            ) {
                initialType = type;
            }
        }
        return [initialType];
    });

    const scaleOptions = React.useMemo(() => {
        return Object.entries(scaleKit?.scale || {}).map(([key, value]) => ({
            value: key,
            content: value.title || key,
        }));
    }, [scaleKit?.scale]);

    const preparedInputProps = React.useMemo(() => {
        const factor = scaleKit?.scale?.[scaleValue[0]]?.factor;

        const result = {
            max: isStringNumber(schema.stringNumber?.maximum)
                ? schema.stringNumber?.maximum
                : undefined,
            min: isStringNumber(schema.stringNumber?.minimum)
                ? schema.stringNumber?.minimum
                : undefined,
            step: isStringNumber(schema.stringNumber?.multipleOf)
                ? schema.stringNumber?.multipleOf
                : '1',
            defaultValue: isStringNumber(schema.default) ? schema.default : undefined,
            value: inputValue || '',
            onUpdate: onChange,
        };

        if (factor) {
            return {
                max: result.max ? new Decimal(result.max).div(factor).toString() : undefined,
                min: result.min ? new Decimal(result.min).div(factor).toString() : undefined,
                step: new Decimal(result.step).div(factor).toString(),
                value: isStringNumber(result.value)
                    ? new Decimal(result.value).div(factor).toString()
                    : result.value,
                onUpdate: (value: string) =>
                    onChange(
                        isStringNumber(value) ? new Decimal(value).mul(factor).toString() : value,
                    ),
            };
        }

        return result;
    }, [inputValue, onChange, scaleKit?.scale, scaleValue, schema]);

    return (
        <EntityContainer
            width="max"
            className={b({error: getBooleanValidationState(meta)})}
            direction="row"
            gap={2}
        >
            <div className={b('input')}>
                <TextInput
                    placeholder={`${schema.examples?.[0] || ''}`}
                    disabled={disabled || schema.readOnly}
                    hasClear
                    size={settings?.size}
                    {...restEntityProps}
                    {...preparedInputProps}
                    onBlur={onBlur}
                    onFocus={onFocus}
                    errorMessage={undefined}
                    validationState={getValidationState(meta)}
                    qa={name}
                />
            </div>
            {scaleOptions.length ? (
                <div style={{width: scaleKit?.minScaleLength}}>
                    <Select
                        width="max"
                        options={scaleOptions}
                        value={scaleValue}
                        onUpdate={setScaleValue}
                        multiple={false}
                        disabled={disabled || schema.readOnly || meta.error}
                        qa={`${name}-scale`}
                        size={settings?.size}
                    />
                </div>
            ) : null}
        </EntityContainer>
    );
};
