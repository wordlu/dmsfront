let keycloakInfo = {
  ip:"",
  login:"",
  logout:"",
  client:location.host.split('.')[0],
  login_redirect_uri:`${window.location.origin}/SystemSelection`,
  logout_redirect_uri:`${location.protocol}//${location.host.split('.')[0]}.${location.host.substring(location.host.indexOf('.')+1)}`
};

setKeycloak();
console.log(keycloakInfo.logout);
function setKeycloak(){
  // set IP
  let First_point = location.host.substring(location.host.indexOf('.')+1);
  keycloakInfo.ip = `${location.protocol}//keycloak${First_point.substring(First_point.indexOf('.'))}`;

  // set login uri
  keycloakInfo.login = `${keycloakInfo.ip}/auth/realms/ld-user/protocol/openid-connect/auth?response_type=code&scope=openid+email+roles&client_id=${keycloakInfo.client}&redirect_uri=${keycloakInfo.login_redirect_uri}`;

  // set logout uri
  keycloakInfo.logout = `${keycloakInfo.ip}/auth/realms/ld-user/protocol/openid-connect/logout?redirect_uri=${keycloakInfo.logout_redirect_uri}`;
}

export default keycloakInfo;
