#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, q, v[101], pref[101];

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> q;                           // q interogari (l, r), 1 <= l <= r <= n

    for (int i = 1; i <= n; i++) pref[i] = pref[i - 1] + v[i];   // sume partiale
    for (int t = 0; t < q; t++)
    {
        int l, r;
        fin >> l >> r;
        cout << "suma[" << l << "," << r << "]: " << pref[r] - pref[l - 1] << "\n";
    }

    int cur = v[1], best = v[1];        // suma maxima a unei secvente de elemente consecutive
    for (int i = 2; i <= n; i++)
    {
        if (cur < 0) cur = v[i];        // un prefix negativ nu ajuta: incepem o secventa noua
        else cur += v[i];
        if (cur > best) best = cur;
    }
    cout << "secventa maxima: " << best << "\n";
    return 0;
}
