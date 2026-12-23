const KEY = "pending_team_invite";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isInviteToken = (token: string | undefined | null): token is string => !!token && UUID.test(token);

/** Remembers an invitation opened while signed out, so it can be accepted right after signing in. */
export const rememberInvite = (token: string) => {
  if (isInviteToken(token)) localStorage.setItem(KEY, token);
};

export const forgetInvite = () => localStorage.removeItem(KEY);

/** Where to go after signing in: the pending invitation when there is one, otherwise the home page. */
export const afterAuthPath = () => {
  const token = localStorage.getItem(KEY);
  return isInviteToken(token) ? `/invitacion/${token}` : "/";
};

export const inviteUrl = (token: string) => `${window.location.origin}/invitacion/${token}`;
