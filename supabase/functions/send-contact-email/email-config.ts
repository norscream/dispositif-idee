export function getEmailConfig(getEnv: (name: string) => string | undefined) {
  return {
    to: [getEnv('CONTACT_EMAIL_TO')?.trim() || 'contact@dispositif-idee.fr'],
    from: getEnv('CONTACT_EMAIL_FROM')?.trim() || 'IDÉE Contact <contact@dispositif-idee.fr>',
  };
}

export function assertEmailAccepted(result: { data: { id: string } | null; error: unknown }) {
  if (result.error || !result.data?.id) {
    throw new Error('Le service de messagerie a refusé le message.');
  }
}