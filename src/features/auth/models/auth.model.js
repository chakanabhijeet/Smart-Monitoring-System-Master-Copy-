export const normalizeLoginResponse = (response) => {
  const data = response?.data || response;
  const rawUser = data?.user || data?.employee || null;
  const topTenantId = data?.tenant_id ?? data?.tenantId;

  const user =
    rawUser && typeof rawUser === "object"
      ? topTenantId != null && rawUser.tenant_id == null && rawUser.tenantId == null
        ? { ...rawUser, tenant_id: topTenantId }
        : rawUser
      : topTenantId != null
      ? { tenant_id: topTenantId }
      : null;

  return {
    token:
      data?.token ||
      data?.access_token ||
      data?.accessToken ||
      null,

    user,

    raw: response,
  };
};