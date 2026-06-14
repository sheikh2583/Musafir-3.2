    }
    } catch (err) {
  ): Promise<RecitationEvaluationResult> {
      uri: input.audioUri,
 */
}
import { endpoints } from '@/services/api/endpoints';
 * v1 scope: uploads the full audio segment and awaits one response (per
      const response = await apiRequest<EvaluateResponseDto>(endpoints.hifz.evaluate, {
interface EvaluateResponseDto {
      }
 * spec §6, "reliable verse progression and word-level correctness" is the
 * initial bar — true low-latency streaming partials are a future
    formData.append('audio', {
      name: 'recitation.m4a',

    const formData = new FormData();
        body: formData,
  }
      throw new RecitationEvaluationError('unknown', 'Could not evaluate recitation. Please try again.');
      });
 * endpoint (which itself proxies an OpenAI-compatible speech model). This is
import type { HifzEvaluationProvider } from '../hifzEvaluationProvider';
 * with a future streaming provider and is intentionally unused here.
 *
        }
  async evaluateRecitation(
          throw new RecitationEvaluationError('network_error', 'No connection — the Hifz Assistant requires internet to evaluate recitation.');
import type { EvaluateRecitationInput, PartialEvaluationUpdate, RecitationEvaluationResult } from '../types';
 * enhancement). `onPartialUpdate` is accepted for interface-compatibility
    } as unknown as Blob);
    try {
        if (err.code === 'network_error') {
import { ApiError } from '@/services/api/errors';
        if (err.code === 'timeout') throw new RecitationEvaluationError('timeout', 'Evaluation timed out. Please try again.');
  result: RecitationEvaluationResult;
    if (input.qariIdForReference) formData.append('qariId', input.qariIdForReference);
/**
        timeoutMs: 45000,
      return response.result;
 * Concrete implementation calling Mutqin's backend recitation-evaluation
import { RecitationEvaluationError } from '../types';
 * contract — everything else depends on `HifzEvaluationProvider`.

}

    _onPartialUpdate?: (update: PartialEvaluationUpdate) => void
      type: 'audio/m4a',
 * the ONLY file in the codebase allowed to know about the specific vendor
    input: EvaluateRecitationInput,
import { apiRequest } from '@/services/api/client';
        method: 'POST',
    formData.append('expectedAyahs', JSON.stringify(input.expectedAyahs));
