import {AbstractControl, ValidationErrors} from "@angular/forms";
import {EVENTLOG} from "./multiset-log-regexes";

/**
 * Implements the `ValidatorFn` type from `@angular/forms`.
 *
 * Performs a simple regex validation of a plaintext event log in a simple multiset syntax.
 *
 * Example of a valid event log:
 * ```
 * SetPc SetCfp +
 * SuggestPc SetUpCfp SendInvites ReceiveAnswers FinalizePc FinalizeCfp +
 * 5*SuggestPc SendInvites SetUpCfp ReceiveAnswers FinalizePc FinalizeCfp +
 * 3 * SuggestPc SendInvites ReceiveAnswers SetUpCfp FinalizePc FinalizeCfp
 * ```
 * @param control
 */
export function multisetLogSyntaxChecker(control: AbstractControl): ValidationErrors | null {
    const val = control?.value as (string | undefined);
    if (!val || !EVENTLOG.test(val)) {
        return {invalid: true}
    }
    return null
}
