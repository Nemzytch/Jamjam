import { FairyPartType } from './FairyPartType';
import { FairyPose } from './FairyPose';
export declare const FAIRY_VARIANTS: {
    hat: {
        readonly top: {
            readonly idle: ["/fairy/fairy-hat-top.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly pointy: {
            readonly idle: ["/fairy/fairy-hat-point.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly bald: {
            readonly idle: ["/fairy/fairy-hat-bald.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly antenna: {
            readonly idle: ["/fairy/fairy-hat-antenna.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly spiky: {
            readonly idle: ["/fairy/fairy-hat-spiky.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly hair: {
            readonly idle: ["/fairy/fairy-hat-hair.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
        readonly ears: {
            readonly idle: ["/fairy/fairy-hat-ears.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
    };
    body: {
        readonly plain: {
            readonly idle: ["/fairy/fairy-body-default.png"];
            readonly thinking: ["/fairy/fairy-body-think.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
    };
    wings: {
        readonly plain: {
            readonly idle: ["/fairy/fairy-wing-0.png"];
            readonly active: ["/fairy/fairy-wing-0.png", "/fairy/fairy-wing-1.png"];
            readonly thinking: ["/fairy/fairy-wing-0.png", "/fairy/fairy-wing-1.png"];
            readonly poof: ["/fairy/fairy-loading.png"];
        };
    };
};
/**
 * A type of variant. eg: The 'pointy' hat variant.
 *
 * @example
 *
 * ```ts
 * const topHatVariant: FairyVariantType<'hat'> = 'top'
 * ```
 */
export type FairyVariantType<T extends FairyPartType> = keyof (typeof FAIRY_VARIANTS)[T];
/**
 * A definition of a variant.
 * It's a map of poses to frames.
 *
 * The idle pose is required, and used for all other undefined poses.
 *
 * @example
 *
 * ```ts
 * const topHatVariant: FairyVariantDefinition = {
 *   idle: ['/fairy/fairy-hat-top-0.png', '/fairy/fairy-hat-top-1.png'],
 *   thinking: ['/fairy/fairy-hat-top-think.png'],
 * }
 * ```
 */
export type FairyVariantDefinition = Partial<Record<FairyPose, string[]>> & {
    idle: string[];
};
//# sourceMappingURL=FairyVariant.d.ts.map