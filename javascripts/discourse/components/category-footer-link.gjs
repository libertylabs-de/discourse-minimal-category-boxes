import icon from "discourse/helpers/d-icon";

const CategoryFooterLink = <template>
  <div class="custom-category-boxes__footer">
    <a class="custom-category-boxes__all-link" href={{@href}}>
      <span>{{@label}}</span>
      {{icon "arrow-right"}}
    </a>
  </div>
</template>;

export default CategoryFooterLink;
