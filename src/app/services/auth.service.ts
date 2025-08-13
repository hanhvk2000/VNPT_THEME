import { Injectable } from '@angular/core';
import dayjs from 'dayjs';
import { jwtDecode } from 'jwt-decode';
import { ToastrService } from 'ngx-toastr';

const CACHE_ITEM_NAME = 'userInfo';
const CACHE_ITEM_ROLEPERMISSION = 'userRoles';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
userInfo: any= [];
  tokenToLogout: string = '';
  userToLogout: string = '';
   userRoles: any = [];
  constructor( private toastr: ToastrService) { 
    this.loadUserSessionFromCache();
  }

  
  /**
   * @param data {any} This is an object, NOT STRING: { token, userInfo, rolePermission }
   * @param rememberMe {boolean}
   */
  public saveUserSessionToCache(data: any, rememberMe: boolean) {
    const { token, userInfo, rolePermission } = data;
    const decodedToken: any = jwtDecode(token);
    const {
      userId,
      email,
      name,
      phoneNumber,
      orgId,
      userData,
      birthday,
      status,
    } = userInfo;

    this.userInfo = {
      userId,
      email,
      name,
      phoneNumber,
      orgId,
      birthday,
      token,
      tokenExp: decodedToken.exp,
      // roleIds: [...new Set<string>(rolePermission.map((rp: any) => rp.roleId))],
      userData,
      status,
      rememberMe,
    };
    this.userRoles = rolePermission.slice();

    this.setCache();
  }

  /**
   * @param newUserData {any} This is an object or array, NOT STRING
   */
  public replaceUserDataInCache(newUserData: any) {
    this.userInfo.userData = newUserData;
    this.setCache();
  }

  /**
   * @param newUserInfo {IUserInfo} All user infos get from DB:
   *
   * { userId, email, name, phoneNumber, orgId, birthday, roleIds, userData, status }
   */

  public updateUserInfoInCache(newUserInfo: any, RolePerInfo: any) {
    this.userInfo = {
      userId: this.userInfo.userId,
      email: newUserInfo.email,
      name: newUserInfo.name,
      phoneNumber: newUserInfo.phoneNumber,
      orgId: newUserInfo.orgId,
      birthday: newUserInfo.birthday,
      token: this.userInfo.token,
      tokenExp: this.userInfo.tokenExp,
      //  roleIds: newUserInfo.roleIds,
      userData: newUserInfo.userData,
      status: newUserInfo.status,
      rememberMe: this.userInfo.rememberMe,
    };
    this.userRoles = [];
    this.userRoles = RolePerInfo.slice();
    this.setCache();

  }
  // /**
  // * @param newRolePerInfo
  // */
  // public updateRolePermissionInfoInCache(RolePerInfo :any) {
  //   this.userRoles = RolePerInfo.slice();

  //   this.setCache();
  //   //console.log(this.userRoles, newRolePerInfo);
  // }

  public clearCache() {
    this.userInfo = null;
    localStorage.removeItem(CACHE_ITEM_NAME);
    this.userRoles = null;
    localStorage.removeItem(CACHE_ITEM_ROLEPERMISSION);

  }

  private loadUserSessionFromCache() {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    const cachedRolesInfo = localStorage.getItem(CACHE_ITEM_ROLEPERMISSION);
    // this.userRoles = JSON.parse(cachedRolesInfo);
    if (cachedUserInfo) {
      try {
        this.userInfo = JSON.parse(cachedUserInfo);
        const tokenExp = this.userInfo.tokenExp || 0;
        const tokenIsExpired = dayjs(tokenExp * 1000).isBefore(dayjs());

        if (tokenIsExpired) {
          this.clearCache();
        } else if (this.userInfo.rememberMe === false) { // I didn't want to be remembered
          this.tokenToLogout = this.userInfo.token;
          this.userToLogout = this.userInfo.userId;
          this.clearCache();
        }
      } catch {
        this.clearCache();
      }
    }
  }

  private setCache() {
    localStorage.setItem(CACHE_ITEM_NAME, JSON.stringify(this.userInfo));
    localStorage.setItem(CACHE_ITEM_ROLEPERMISSION, JSON.stringify(this.userRoles));
  }
   public showSuccess(text: string) {
    this.toastr.success(text, 'Thông báo', { positionClass: 'toast-top-right' });
  }

  public showError(text: string) {
    this.toastr.error(text, 'Lỗi', { positionClass: 'toast-top-right' });
  }

  public showWarning(text: string) {
    this.toastr.warning(text, 'Thông báo', { positionClass: 'toast-top-right' });
  }
}
