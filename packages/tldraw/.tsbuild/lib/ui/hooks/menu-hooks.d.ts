/** @internal */
export declare const useThreeStackableItems: () => boolean;
/** @internal */
export declare const useIsInSelectState: () => boolean;
/** @internal */
export declare const useAllowGroup: () => boolean;
/** @internal */
export declare const useAllowUngroup: () => boolean;
export declare const showMenuPaste: boolean;
/**
 * Returns true if the number of LOCKED OR UNLOCKED selected shapes is at least min or at most max.
 */
export declare function useAnySelectedShapesCount(min?: number, max?: number): number | boolean;
/**
 * Returns true if the number of UNLOCKED selected shapes is at least min or at most max.
 * @public
 */
export declare function useUnlockedSelectedShapesCount(min?: number, max?: number): number | boolean;
export declare function useShowAutoSizeToggle(): boolean;
export declare function useHasLinkShapeSelected(): boolean;
export declare function useOnlyFlippableShape(): boolean | null;
/** @public */
export declare function useCanRedo(): boolean;
/** @public */
export declare function useCanUndo(): boolean;
//# sourceMappingURL=menu-hooks.d.ts.map