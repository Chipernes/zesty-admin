import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { AuthResponse, SignInInput } from '../../../generated/zesty.types.ts';

export const signInMutationCall = gql`
mutation SignIn($signInInput: SignInInput!) {
  signIn(signInInput: $signInInput) {
    userId
    role
    accessToken
  }
}`;

export type UseSignInMutationResponse = {
  signIn: AuthResponse;
};

export type UseSignInMutation = [
  (signInInput: SignInInput) => Promise<AuthResponse | null>,
  MutationResult<UseSignInMutationResponse>,
];

export const useSignInMutation = (): UseSignInMutation => {
  const [signInMutation, state] = useMutation<UseSignInMutationResponse>(signInMutationCall);

  const executeSignInMutation = useCallback(async (signInInput: SignInInput) => {
    try {
      const { data } = await signInMutation({
        variables: { signInInput },
      });
      if (!data?.signIn) {
        // errorToast(t('errors_standard'));
        return null;
      }
      return data?.signIn;
    } catch (error: unknown) {
      return null;
    }
  }, [signInMutation]);

  return [executeSignInMutation, state];
};
