import type React from 'react';

import type {FieldRenderProps} from 'react-final-form';

import type {SchemaRendererMode} from '../constants';
import type {SchemaRendererSettings} from '../useSchemaRenderer';

import type {SchemaToValueType} from './helpers';
import type {JsonSchema} from './schema';

export interface NodeLayoutProps<
    Schema extends JsonSchema,
    Props extends Record<string, any> = {},
    Value extends SchemaToValueType<Schema> = SchemaToValueType<Schema>,
> extends FieldRenderProps<Value | null | undefined> {
    children: React.ReactNode;
    headName: string;
    mode: SchemaRendererMode;
    props: Partial<Props>;
    /** Base for the node's `data-qa` values (getQaBase) */
    qa: string;
    schema: Schema;
    schemaPath: string;
    settings?: SchemaRendererSettings;
}

export type NodeLayout<
    Schema extends JsonSchema,
    Props extends Record<string, any> = {},
    Value extends SchemaToValueType<Schema> = SchemaToValueType<Schema>,
> = React.FC<NodeLayoutProps<Schema, Props, Value>>;

export interface NodeEntityProps<
    Schema extends JsonSchema,
    Props extends Record<string, any> = {},
    LayoutProps extends Record<string, any> = {},
    Value extends SchemaToValueType<Schema> = SchemaToValueType<Schema>,
> extends FieldRenderProps<Value | null | undefined> {
    Layout?: NodeLayout<Schema, LayoutProps>;
    headName: string;
    layoutProps?: Partial<LayoutProps>;
    mode: SchemaRendererMode;
    props: Partial<Props>;
    /** Base for the entity's `data-qa` values (getQaBase) */
    qa: string;
    schema: Schema;
    schemaPath: string;
    settings?: SchemaRendererSettings;
}

export type NodeEntity<
    Schema extends JsonSchema,
    Props extends Record<string, any> = {},
    LayoutProps extends Record<string, any> = {},
    Value extends SchemaToValueType<Schema> = SchemaToValueType<Schema>,
> = React.FC<NodeEntityProps<Schema, Props, LayoutProps, Value>>;
