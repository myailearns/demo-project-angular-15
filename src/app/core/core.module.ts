import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { NgModule, inject } from "@angular/core";

@NgModule({
  imports: [CommonModule, HttpClientModule],
  exports: [HttpClientModule]
})
export class CoreModule {
  constructor() {
    const parent = inject(CoreModule, { optional: true, skipSelf: true });

    if (parent) {
      throw new Error(
        "CoreModule is already loaded. Import it only in AppModule."
      );
    }
  }
}
