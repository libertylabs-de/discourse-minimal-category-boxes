import Component from "@glimmer/component";
import { service } from "@ember/service";

import {
  currentPathname,
  isCategoryPath,
  isDiscoveryHome,
} from "../lib/liberty-routes";
import CategoryBoxes from "./category-boxes";
import CategoryFooterLink from "./category-footer-link";
import CategoryHeader from "./category-header";

export default class CustomCategoryBoxes extends Component {
  @service router;
  @service site;

  // ... classNames, categories, currentRouteName unchanged ...

  get currentPathname() {
    return currentPathname(this.router);
  }

  get isOnCategoryPage() {
    return isCategoryPath(this.currentPathname);
  }

  // "/", "/latest", "/hot", "/new"
  get isHomepage() {
    return isDiscoveryHome(this.currentPathname);
  }

  // ... everything else (settings, sections, template) unchanged ...
}
