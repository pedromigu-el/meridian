# MERIDIAN IAS Theme System

The interface now exposes ten localized atmospheres, each with a deliberate dark and light variant. Solar is the default identity.

| Theme | PT-BR | EN-US | ES-ES |
| --- | --- | --- | --- |
| solar | Solar | Solar | Solar |
| nebula | Nebulosa | Nebula | Nebulosa |
| aurora | Aurora | Aurora | Aurora |
| ocean | Oceano | Ocean | Océano |
| volcano | Vulcão | Volcano | Volcán |
| forest | Floresta | Forest | Bosque |
| eclipse | Eclipse | Eclipse | Eclipse |
| coral | Coral | Coral | Coral |
| frost | Geada | Frost | Escarcha |
| desert | Deserto | Desert | Desierto |

Theme state is stored in `meridian_v1_state.theme` as `<theme>-<dark|light>`. Older `dark` and `light` values migrate to `solar-dark` and `solar-light`. All palettes use semantic CSS tokens and work offline without new dependencies.
