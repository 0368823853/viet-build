import { GeneralWhiteLabelParam } from "@shared/models/white-labeling.models";
import { TitleService } from "@core/services/title.service";
import { LogoService } from "@core/services/logo.service";
import { ImageService } from "@core/http/image.service";
export declare class GeneralWhitelabelService {
    private titleService;
    private logoService;
    private imageService;
    constructor(titleService: TitleService, logoService: LogoService, imageService: ImageService);
    applyGeneralWhiteLabelSettings(settings: GeneralWhiteLabelParam): void;
    private applyImageFromGeneral;
}
