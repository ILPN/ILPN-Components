// Adapted from: https://github.com/ILPN/ILPN-Module-Interactive-Inductive-Miner/blob/master/src/app/components/data-input/data-input.component.ts
import {AbstractControl, ValidationErrors} from "@angular/forms";

/**
 * Implements the `ValidatorFn` type from `@angular/forms`.
 *
 * Performs a simple regex validation of a plaintext event log in a simple multiset syntax.
 *
 * Example of a valid event log:
 * ```
 * SetPc SetCfp +
 * SuggestPc SetUpCfp SendInvites ReceiveAnswers FinalizePc FinalizeCfp +
 * SuggestPc SendInvites SetUpCfp ReceiveAnswers FinalizePc FinalizeCfp +
 * SuggestPc SendInvites ReceiveAnswers SetUpCfp FinalizePc FinalizeCfp
 * ```
 * @param control
 */
export function multisetLogSyntaxChecker(control: AbstractControl): ValidationErrors | null {
    const val = (control?.value as string)?.trim()
    if (!val ||
        val.match(/\+\s*\+/) || // Prevent empty traces
        !val.match(/^[a-zA-Z0-9\s\n+]+$/) ||
        val.startsWith("+") || val.endsWith("+")) {
        return {invalid: true}
    }
    return null
}
