@Injectable({
    providedIn: 'root'
})
export class StudentTrainingApiService extends NBaseApiService {
    private _toast = inject(NToastService);
    
    public getStudentsList(offset: number): Observable<IStudent[]> {
        return this._http.post(
            `${this._settings.apiHost}/${NConstants.Routes.allStudents}`,
            <IQuery>{
                include: [NConstants.Fields.TrainingStates],
                take: NConstants.Paginator.defaultTake,
                offset: NConstants.Paginator.defaultTake + offset
            }
        ).pipe(
            map((res: NResult) => {
                if (res.code === NResultCode.Success) {
                    return res.items;
                } else {
                    this._toast.showToast(res.message);
                    return [];
                }
            })
        )
    }
}