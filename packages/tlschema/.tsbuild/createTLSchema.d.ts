import { LegacyMigrations, MigrationSequence, StoreSchema, StoreValidator } from '@tldraw/store';
import { TLStoreProps } from './TLStore';
import { TLRecord } from './records/TLRecord';
import { TLPropsMigrations } from './recordsWithProps';
/**
 * Configuration information for a schema type (shape or binding), including its properties,
 * metadata, and migration sequences for data evolution over time.
 *
 * @public
 * @example
 * ```ts
 * import { arrowShapeMigrations, arrowShapeProps } from './shapes/TLArrowShape'
 *
 * const myShapeSchema: SchemaPropsInfo = {
 *   migrations: arrowShapeMigrations,
 *   props: arrowShapeProps,
 *   meta: {
 *     customField: T.string,
 *   },
 * }
 * ```
 */
export interface SchemaPropsInfo {
    /**
     * Migration sequences for handling data evolution over time. Can be legacy migrations,
     * props-specific migrations, or general migration sequences.
     */
    migrations?: LegacyMigrations | TLPropsMigrations | MigrationSequence;
    /**
     * Validation schema for the shape or binding properties. Maps property names to their validators.
     */
    props?: Record<string, StoreValidator<any>>;
    /**
     * Validation schema for metadata fields. Maps metadata field names to their validators.
     */
    meta?: Record<string, StoreValidator<any>>;
}
/**
 * The complete schema definition for a tldraw store, encompassing all record types,
 * validation rules, and migration sequences. This schema defines the structure of
 * the persistent data model used by tldraw.
 *
 * @public
 * @example
 * ```ts
 * import { createTLSchema, defaultShapeSchemas } from '@tldraw/tlschema'
 * import { Store } from '@tldraw/store'
 *
 * const schema: TLSchema = createTLSchema({
 *   shapes: defaultShapeSchemas,
 * })
 *
 * const store = new Store({ schema })
 * ```
 */
export type TLSchema = StoreSchema<TLRecord, TLStoreProps>;
/**
 * Default shape schema configurations for all built-in tldraw shape types.
 * Each shape type includes its validation props and migration sequences.
 *
 * This object contains schema information for:
 * - arrow: Directional lines that can bind to other shapes
 * - bookmark: Website bookmark cards with preview information
 * - draw: Freehand drawing paths created with drawing tools
 * - embed: Embedded content from external services (YouTube, Figma, etc.)
 * - frame: Container shapes for organizing content
 * - geo: Geometric shapes (rectangles, ellipses, triangles, etc.)
 * - group: Logical groupings of multiple shapes
 * - highlight: Highlighting strokes from the highlighter tool
 * - image: Raster image shapes referencing image assets
 * - line: Multi-point lines and splines
 * - note: Sticky note shapes with text content
 * - text: Rich text shapes with formatting support
 * - video: Video shapes referencing video assets
 *
 * @public
 * @example
 * ```ts
 * import { createTLSchema, defaultShapeSchemas } from '@tldraw/tlschema'
 *
 * // Use all default shapes
 * const schema = createTLSchema({
 *   shapes: defaultShapeSchemas,
 * })
 *
 * // Use only specific default shapes
 * const minimalSchema = createTLSchema({
 *   shapes: {
 *     geo: defaultShapeSchemas.geo,
 *     text: defaultShapeSchemas.text,
 *   },
 * })
 * ```
 */
export declare const defaultShapeSchemas: {
    arrow: {
        migrations: MigrationSequence;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLArrowShape").TLArrowShape>;
    };
    bookmark: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLBookmarkShape").TLBookmarkShape>;
    };
    draw: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLDrawShape").TLDrawShape>;
    };
    embed: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLEmbedShape").TLEmbedShape>;
    };
    frame: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLFrameShape").TLFrameShape>;
    };
    geo: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLGeoShape").TLGeoShape>;
    };
    group: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLGroupShape").TLGroupShape>;
    };
    highlight: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLHighlightShape").TLHighlightShape>;
    };
    image: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLImageShape").TLImageShape>;
    };
    line: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLLineShape").TLLineShape>;
    };
    note: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLNoteShape").TLNoteShape>;
    };
    text: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLTextShape").TLTextShape>;
    };
    video: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./shapes/TLVideoShape").TLVideoShape>;
    };
};
/**
 * Default binding schema configurations for all built-in tldraw binding types.
 * Bindings represent relationships between shapes, such as arrows connected to shapes.
 *
 * Currently includes:
 * - arrow: Bindings that connect arrow shapes to other shapes at specific anchor points
 *
 * @public
 * @example
 * ```ts
 * import { createTLSchema, defaultBindingSchemas } from '@tldraw/tlschema'
 *
 * // Use default bindings
 * const schema = createTLSchema({
 *   bindings: defaultBindingSchemas,
 * })
 *
 * // Add custom binding alongside defaults
 * const customSchema = createTLSchema({
 *   bindings: {
 *     ...defaultBindingSchemas,
 *     myCustomBinding: {
 *       props: myCustomBindingProps,
 *       migrations: myCustomBindingMigrations,
 *     },
 *   },
 * })
 * ```
 */
export declare const defaultBindingSchemas: {
    arrow: {
        migrations: TLPropsMigrations;
        props: import("./recordsWithProps").RecordProps<import("./bindings/TLArrowBinding").TLArrowBinding>;
    };
};
/**
 * Creates a complete TLSchema for use with tldraw stores. This schema defines the structure,
 * validation, and migration sequences for all record types in a tldraw application.
 *
 * The schema includes all core record types (pages, cameras, instances, etc.) plus the
 * shape and binding types you specify. Style properties are automatically collected from
 * all shapes to ensure consistency across the application.
 *
 * @param options - Configuration options for the schema
 *   - shapes - Shape schema configurations. Defaults to defaultShapeSchemas if not provided
 *   - bindings - Binding schema configurations. Defaults to defaultBindingSchemas if not provided
 *   - migrations - Additional migration sequences to include in the schema
 * @returns A complete TLSchema ready for use with Store creation
 *
 * @public
 * @example
 * ```ts
 * import { createTLSchema, defaultShapeSchemas, defaultBindingSchemas } from '@tldraw/tlschema'
 * import { Store } from '@tldraw/store'
 *
 * // Create schema with all default shapes and bindings
 * const schema = createTLSchema()
 *
 * // Create schema with custom shapes added
 * const customSchema = createTLSchema({
 *   shapes: {
 *     ...defaultShapeSchemas,
 *     myCustomShape: {
 *       props: myCustomShapeProps,
 *       migrations: myCustomShapeMigrations,
 *     },
 *   },
 * })
 *
 * // Create schema with only specific shapes
 * const minimalSchema = createTLSchema({
 *   shapes: {
 *     geo: defaultShapeSchemas.geo,
 *     text: defaultShapeSchemas.text,
 *   },
 *   bindings: defaultBindingSchemas,
 * })
 *
 * // Use the schema with a store
 * const store = new Store({
 *   schema: customSchema,
 *   props: {
 *     defaultName: 'My Drawing',
 *   },
 * })
 * ```
 */
export declare function createTLSchema({ shapes, bindings, migrations, }?: {
    shapes?: Record<string, SchemaPropsInfo>;
    bindings?: Record<string, SchemaPropsInfo>;
    migrations?: readonly MigrationSequence[];
}): TLSchema;
//# sourceMappingURL=createTLSchema.d.ts.map