#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], x[101], viz[101];

int main()
{
    int u, w, k;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> u >> w;
        a[u][w] = a[w][u] = 1;
    }
    fin >> k;
    for (int i = 1; i <= k; i++) fin >> x[i];

    bool lant = true;                   // x[1..k] este lant ?
    for (int i = 1; i < k; i++)
        if (a[x[i]][x[i + 1]] == 0) lant = false;
    if (!lant) { cout << "nu este lant"; return 0; }

    bool distincte = true;              // toate nodurile distincte ?
    for (int i = 1; i <= k; i++)
    {
        if (viz[x[i]]) distincte = false;
        viz[x[i]] = 1;
    }
    if (distincte) { cout << "lant elementar"; return 0; }

    // ciclu elementar: x[1] = x[k], k >= 4, restul distincte
    bool ciclu = (k >= 4 && x[1] == x[k]);
    for (int i = 1; i <= n; i++) viz[i] = 0;
    for (int i = 1; i < k && ciclu; i++)
    {
        if (viz[x[i]]) ciclu = false;
        viz[x[i]] = 1;
    }
    if (ciclu) cout << "ciclu elementar";
    else cout << "lant care nu este elementar";
    return 0;
}
