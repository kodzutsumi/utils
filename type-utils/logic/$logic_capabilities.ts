// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $UseCondition,
  $UseFinal,
  $UseInverted,
  $UseNullSetting,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

/**
 * Represents the capabilities available for logical operations within the type system.
 *
 * Determines how logical operations are processed on an operand (`Operand`).
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |------------|-----------|-------------|
 * | `$UseCondition` | No | Indicates that conditional types are supported. |
 * | `$UseFinal` | No | Indicates that boolean finalization is supported. |
 * | `$UseInverted` | No | Indicates that logical inversion is supported. |
 * | `$UseUnsafe` | No | Indicates that boolean type safety is supported. |
 * | `$UseNullSetting` | No | Used by itself, overrides defaults, and forces capability setting inference. |
 *
 * ### Defaults
 * | Capability | Default | Inferred? |
 * |------------|---------|-----------|
 * | `$UseCondition` | `$AsCondition` | No |
 * | `$UseFinal` | `$AsRunoff` | Yes |
 * | `$UseInverted` | `$AsInverted` | Yes |
 * | `$UseUnsafe` | `$AsUnsafe` | Yes |
 *
 * > [!NOTE]
 * > ___Inferred?___ indicates the setting default is inferred if not present in the capability settings.
 *
 * ### Behavior matrix
 * | Name | `$UseCondition` | `$UseFinal` | `$UseInverted` | `$UseUnsafe` |
 * |------|----------------|------------|----------------|------------|
 * | __Default/inferred__ | _inferred_ | _inferred_ | _inferred_ | _inferred_ |
 * | __Safe then__ | `$Then<ThenType>` | _inferred_ | _inferred_ | _inferred_ |
 * | __Safe else__ | `$Else<ElseType>` | _inferred_ | _inferred_ | _inferred_ |
 * | __Safe full condition__ | `$ConditionOf<ThenType, ElseType>` | _inferred_ | _inferred_ | _inferred_ |
 * | __Finalized__ | _inferred_ | `$AsFinal` | _inferred_ | _inferred_ |
 * | __Finalized then__ | `$Then<ThenType>` | `$AsFinal` | _inferred_ | _inferred_ |
 * | __Finalized else__ | `$Else<ElseType>` | `$AsFinal` | _inferred_ | _inferred_ |
 * | __Finalized full condition__ | `$ConditionOf<ThenType, ElseType>` | `$AsFinal` | _inferred_ | _inferred_ |
 * | __Inverted__ | _inferred_ | _inferred__ | `$AsInverted` | _inferred_ |
 * | __Inverted then__ | `$Then<ThenType>` | _inferred_ | `$AsInverted` | _inferred_ |
 * | __Inverted else__ | `$Else<ElseType>` | _inferred_ | `$AsInverted` | _inferred_ |
 * | __Inverted full condition__ | `$ConditionOf<ThenType, ElseType>` | _inferred_ | `$AsInverted` | _inferred_ |
 * | __Unsafe__ | _inferred_ | _inferred_ | _inferred_ | `$AsUnsafe` |
 * | __Unsafe then__ | `$Then<ThenType>` | _inferred_ | _inferred_ | `$AsUnsafe` |
 * | __Unsafe else__ | `$Else<ElseType>` | _inferred_ | _inferred_ | `$AsUnsafe` |
 * | __Unsafe full condition__ | `$ConditionOf<ThenType, ElseType>` | _inferred_ | _inferred_ | `$AsUnsafe` |
 * | __Inverted finalized__ | _inferred_ | `$AsFinal` | `$AsInverted` | _inferred_ |
 * | __Inverted finalized then__ | `$Then<ThenType>` | `$AsFinal` | `$AsInverted` | _inferred_ |
 * | __Inverted finalized else__ | `$Else<ElseType>` | `$AsFinal` | `$AsInverted` | _inferred_ |
 * | __Inverted finalized full condition__ | `$ConditionOf<ThenType, ElseType>` | `$AsFinal` | `$AsInverted` | _inferred_ |
 * | __Unsafe finalized__ | _inferred_ | `$AsFinal` | _inferred_ | `$AsUnsafe` |
 * | __Unsafe finalized then__ | `$Then<ThenType>` | `$AsFinal` | _inferred_ | `$AsUnsafe` |
 * | __Unsafe finalized else__ | `$Else<ElseType>` | `$AsFinal` | _inferred_ | `$AsUnsafe` |
 * | __Unsafe finalized full condition__ | `$ConditionOf<ThenType, ElseType>` | `$AsFinal` | _inferred_ | `$AsUnsafe` |
 * | __Unsafe inverted__ | _inferred_ | _inferred__ | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe inverted then__ | `$Then<ThenType>` | _inferred_ | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe inverted else__ | `$Else<ElseType>` | _inferred_ | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe inverted full condition__ | `$ConditionOf<ThenType, ElseType>` | _inferred_ | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe finalized inverted__ | _inferred_ | `$AsFinal` | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe finalized inverted then__ | `$Then<ThenType>` | `$AsFinal` | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe finalized inverted else__ | `$Else<ElseType>` | `$AsFinal` | `$AsInverted` | `$AsUnsafe` |
 * | __Unsafe finalized inverted full condition__ | `$ConditionOf<ThenType, ElseType>` | `$AsFinal` | `$AsInverted` | `$AsUnsafe` |
 *
 * #### Default/inferred
 * Will return `true` if `Operand` is `true`, `false` if `Operand` is `false`, otherwise `boolean`.
 *
 * #### Safe then
 * Will return the `ThenType` type if `Operand` is `true`, `false` if `Operand` is `false`, otherwise `ThenType | false`.
 *
 * #### Safe else
 * Will return `true` if `Operand` is `true`, the `ElseType` type if `Operand` is `false`, otherwise `true | ElseType`.
 *
 * #### Safe full condition
 * Will return the `ThenType` type if `Operand` is `true`, the `ElseType` type if `Operand` is `false`, otherwise `ThenType | ElseType`.
 *
 * #### Finalized
 * Will finalize `Operand` (convert it to a concrete boolean type), returning `true` if the result is `true`, `false` if `false`, otherwise `boolean`.
 *
 * #### Finalized then
 * Will finalize `Operand` (convert it to a concrete boolean type), returning the `ThenType` type if the result is `true`, `false` if `false`, otherwise `ThenType | false`.
 *
 * #### Finalized else
 * Will finalize `Operand` (convert it to a concrete boolean type), returning `true` if the result is `true`, the `ElseType` type if `false`, otherwise `true | ElseType`.
 *
 * #### Finalized full condition
 * Will finalize `Operand` (convert it to a concrete boolean type), returning the `ThenType` type if the result is `true`, the `ElseType` type if `false`, otherwise `ThenType | ElseType`.
 *
 * #### Inverted
 * Will invert `Operand`, returning `true` if the result is `true`, `false` if
 * `false`, otherwise `boolean`.
 *
 * #### Inverted then
 * Will invert `Operand`, returning the `ThenType` type if the result is`true`, `false` if `false`, otherwise `ThenType | false`.
 *
 * #### Inverted else
 * Will invert `Operand`, returning `true` if the result is `true`, the `ElseType` type if `false`, otherwise `true | ElseType`.
 *
 * #### Inverted full condition
 * Will invert `Operand`, returning the `ThenType` type if the result is `true`, the `ElseType` type if `false`, otherwise `ThenType | ElseType`.
 *
 * #### Unsafe
 * Will return `true` if `Operand` is `true` or `boolean`, `false` if `Operand` is `false`.
 *
 * #### Unsafe then
 * Will return the `ThenType` type if `Operand` is `true` or `boolean`, `false` if `Operand` is `false`.
 *
 * #### Unsafe else
 * Will return `true` if `Operand` is `true` or `boolean`, `false` if `Operand` is `false`.
 *
 * #### Unsafe full condition
 * Will return the `ThenType` type if `Operand` is `true` or `boolean`, the `ElseType` type if `Operand` is `false`.
 *
 * #### Inverted finalized
 * Will finalize and invert `Operand`, returning `true` if the result is `true`, `false` if `false`, otherwise `boolean`.
 *
 * #### Inverted finalized then
 * Will finalize and invert `Operand`, returning the `ThenType` type if the result is `true`, `false` if `false`, otherwise `ThenType | false`.
 *
 * #### Inverted finalized else
 * Will finalize and invert `Operand`, returning `true` if the result is `true`, the `ElseType` type if `false`, otherwise `true | ElseType`.
 *
 * #### Inverted finalized full condition
 * Will finalize and invert `Operand`, returning the `ThenType` type if the result is `true`, the `ElseType` type if `false`, otherwise `ThenType | ElseType`.
 *
 * #### Unsafe finalized
 * Will finalize `Operand`, returning `true` if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe finalized then
 * Will finalize `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe finalized else
 * Will finalize `Operand`, returning `true` if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * #### Unsafe finalized full condition
 * Will finalize `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * #### Unsafe inverted
 * Will invert `Operand`, returning `true` if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe inverted then
 * Will invert `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe inverted else
 * Will invert `Operand`, returning `true` if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * #### Unsafe inverted full condition
 * Will invert `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * #### Unsafe finalized inverted
 * Will finalize and invert `Operand`, returning `true` if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe finalized inverted then
 * Will finalize and invert `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, `false` if `false`.
 *
 * #### Unsafe finalized inverted else
 * Will finalize and invert `Operand`, returning `true` if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * #### Unsafe finalized inverted full condition
 * Will finalize and invert `Operand`, returning the `ThenType` type if the result is `true` or `boolean`, the `ElseType` type if `false`.
 *
 * @see {@linkcode $UseCondition}
 * @see {@linkcode $UseInverted}
 * @see {@linkcode $UseUnsafe}
 * @see {@linkcode $UseFinal}
 * @see {@linkcode $UseNullSetting}
 */
export type $LogicCapabilities =
  | $UseCondition
  | $UseInverted
  | $UseUnsafe
  | $UseFinal
  | $UseNullSetting;
