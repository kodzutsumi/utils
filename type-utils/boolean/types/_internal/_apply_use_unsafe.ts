import type {
  $AsSafe,
  $AsUnsafe,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

type $Capabilities = $UseUnsafe;
type $Defaults = $AsSafe;

/**
 * Applies the `$UseUnsafe` capability to the given boolean operand.
 *
 * @template Operand - The boolean operand to which the `$UseUnsafe` capability is applied.
 * @template $Settings - The capabilities that influence the application.
 *
 * @internal
 */
export type _ApplyUseUnsafe<
  Operand extends boolean = boolean,
  $Settings extends $Capabilities = $Defaults,
> = $Settings extends $AsUnsafe ? true extends Operand ? true
  : false
  : Operand;
